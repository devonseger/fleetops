import express from "express";

const router = express.Router();

router.get("/documents", (req, res) => {
  // Placeholder logic for fetching documents
  const documents = [
    { id: 1, name: "Registration", type: "Truck", truckId: 1 },
    { id: 2, name: "Insurance", type: "Trailer", trailerId: 2 },
    { id: 3, name: "Maintenance Record", type: "Truck", truckId: 1 },
  ];
  res.json(documents);
});

router.post("/documents", (req, res) => {
  const { name, type, truckId, trailerId } = req.body;
  // Placeholder logic for creating a new document
  const newDocument = { id: Date.now(), name, type, truckId, trailerId };
  res.status(201).json(newDocument);
});

router.get("/documents/:id", (req, res) => {
  const documentId = parseInt(req.params.id, 10);
  // Placeholder logic for fetching a single document by ID
  const document = {
    id: documentId,
    name: "Registration",
    type: "Truck",
    truckId: 1,
  };
  res.json(document);
});

router.patch("/documents/:id", (req, res) => {
  const documentId = parseInt(req.params.id, 10);
  const { name, type, truckId, trailerId } = req.body;
  // Placeholder logic for updating a document
  const updatedDocument = { id: documentId, name, type, truckId, trailerId };
  res.json(updatedDocument);
});

router.delete("/documents/:id", (req, res) => {
  const documentId = parseInt(req.params.id, 10);
  // Placeholder logic for deleting a document
  res.sendStatus(204);
});

export default router;
