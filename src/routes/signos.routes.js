const express = require("express");
const router = express.Router();
const signos = require("../data/signos")

let proximoId = signos.length +1;


// GET SIGNOS POR ID: Busca os signos por ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const signo = signos.find((item) => item.id === id); 

  if (!signo) {
    return res.status(404).json({ mensagem: "Signo não encontrado" });
  }

  res.json(signo);
});

// POST SIGNOS: Cria um novo signo
router.post("/", (req, res) => {
    const {
        signo,
        caracteristicas,
        periodo
    } = req.body;

    if (!signo || !caracteristicas || !periodo) {
        return res.status(400).json({mensagem: "Preencha todos os campos: signo, característica e período corretamente"})
    }

    const novoSigno = {
        id: proximoId++,
        signo,
        caracteristicas,
        periodo
    };

    signos.push(novoSigno);
    res.status(201).json(novoSigno);
});


// PUT SIGNOS: Atualiza um signo pelo ID
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = signos.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Signo não encontrado" });
  }

  const { signo, caracteristicas, periodo } = req.body;

  signos[index] = {
    id,
    signo: signo || signos[index].signo,
    caracteristicas: caracteristicas || signos[index].caracteristicas,
    periodo: periodo || signos[index].periodo
  };

  res.json(signos[index]);
});

// DELETE SIGNOS: Remove um signo por ID.
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = signos.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({mensagem: "Signo não encontrado"});
    }

    const removido = signos.splice(index, 1);
    res.json({mensagem: "Signo removido com sucesso", signo: removido [0]});
});

module.exports = router;