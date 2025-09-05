require('dotenv').config();

const express = require('express'); //Framework
const pool = require('./db'); //Acceso BD

//Framework
const app = express();

app.use(express.json());

const port = process.env.PORT || 3000;

const handDbError = (res, error) => {
  console.error('Error en la base de datos: ', error);
  res.status(500).json({error: 'Error interno en el servicio'})
};

//Verbos:
//ENDPOINT

//GET - CONSULTA TODOS LOS DATOS
app.get('/animales', async (req, res) => {
  try{
    const [rows] = await pool.query('SELECT * FROM animales ORDER BY id DESC');
    res.status(200).json(rows);
  }catch(error){
    handDbError(res, error);
  }
});

//*** PENDIENTE *** //
//GET - BUSCADOR POR ID
app.get('/animales/buscar/:id', async (req, res) => {
  try{
  const{id}=req.params;
  const [rows] = await pool.query('SELECT * FROM animales WHERE id = ?',[id]);
  if (rows.length === 0){
    return res.status(404).json({message: "Registro de Animal no encontrado"});
  }
  res.status(200).json(rows[0]);
}catch(error){
    handDbError(res,error)
  }
});

//POST (registrar)
app.post('/animales', async (req, res) => {   
  const {nombre, tipo, raza, genero, peso, color} = req.body;

  if (!nombre || !tipo || !raza || !genero || !peso || !color){
    return res.status(400).json({error: "Todos los campos son obligatorios"});
  }

  //Insertar nuevo registro
  try{
    const [result] = await pool.query("INSERT INTO animales (nombre, tipo, raza, genero, peso, color) VALUES (?,?,?,?,?,?)", [nombre, tipo, raza, genero, peso, color]);
    const nuevoRegistro = { id: result.insertId };
    res.status(201).json(nuevoRegistro);
  }catch(error){
    handDbError(res, error);
  }
});

//PUT
app.put('/animales/:id', async (req, res) => {
  //ID (PK) viene como parte del ENDPOINT
  const { id } = req.params;
  
  //Campos viene en JSON
  const { nombre, tipo, raza, genero, peso, color } = req.body;

  if (!nombre || !tipo || !raza || !genero || !peso || !color){
    return res.status(400).json({error: "Todos los campos son obligatorios"});
  }

  try{
    const [result] = await pool.query(
      "UPDATE animales SET nombre = ?, tipo = ?, raza = ?, genero = ?, peso = ?, color = ? WHERE id = ?", 
      [nombre, tipo, raza, genero, peso, color,id]);

    if (result.affectedRows === 0){
      return res.status(404).json({message: "Registro de Animal no encontrado"});
    }

    return res.status(200).json({success: true,message:"Datos del Animal actualizado correctamente"});

  }catch(error){
    handDbError(res, error);
  }

});

//DELETE (eliminación física)
app.delete('/animales/:id', async (req, res) => {
  const { id } = req.params;

  try{
    const [result] = await pool.query("DELETE FROM animales WHERE id = ?", [id]);

    if (result.affectedRows === 0){
      return res.status(404).json({message: "Animal no encontrado para su eliminacióon del registro"});
    }

    return res.status(200).json({success:true,message: "Registro de animal eliminado correctamente"})

  }catch(error){
    handDbError(res, error);
  }

});

//Ejecutar
app.listen(port, () => {
  console.log(`Servidor iniciado en http://localhost:${port}`);
});