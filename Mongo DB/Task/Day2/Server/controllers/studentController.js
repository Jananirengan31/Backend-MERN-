
const createCrudController = (Model) => {

  // CREATE - Add new record
  const addRecord = async (req, res) => {
    try {
      const record = await Model.create(req.body);
      res.status(201).json({
        message: "Record added successfully",
        data: record
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // READ - Get all records
  const getRecords = async (req, res) => {
    try {
      const records = await Model.find();
      res.status(200).json(records);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  // READ - Get single record
  const getRecordById = async (req, res) => {
    try {
      const record = await Model.findById(req.params.id);

      if (!record) {
        return res.status(404).json({ message: "Record not found" });
      }

      res.status(200).json(record);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // UPDATE - Update record
  const updateRecord = async (req, res) => {
    try {
      const record = await Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );

      if (!record) {
        return res.status(404).json({ message: "Record not found" });
      }

      res.status(200).json({
        message: "Record updated successfully",
        data: record
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // DELETE - Delete record
  const deleteRecord = async (req, res) => {
    try {
      const record = await Model.findByIdAndDelete(req.params.id);

      if (!record) {
        return res.status(404).json({ message: "Record not found" });
      }

      res.status(200).json({
        message: "Record deleted successfully"
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  return {
    addRecord,
    getRecords,
    getRecordById,
    updateRecord,
    deleteRecord
  };
};

export default createCrudController;
