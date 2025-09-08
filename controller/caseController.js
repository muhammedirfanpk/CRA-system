import caseModel from "../models/caseModel.js";
import customerModel from "../models/customerModel.js";


export const getAllCase = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === "staff") {
      query.assignedTo = req.user._id;
    }

    const cases = await caseModel
      .find(query)
      .populate("customer", "name contactInfo status")
      .populate("assignedTo", "username role");

    if (!cases || cases.length === 0) {
      return res.status(404).json({ message: "No cases found" });
    }

    res.status(200).json(cases);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const createCase = async (req, res) => {
  try {
    const { customer, assignedTo, priority } = req.body;

    if (!customer) {
      return res.status(400).json({ message: "Customer is required" });
    }

    const existingCustomer = await customerModel.findById(customer);
    if (!existingCustomer) {
      return res.status(404).json({ message: "Customer not found" });
    }

   
    const assignedUser = req.user.role === "staff" ? req.user._id : assignedTo;

    
    const newCase = await caseModel.create({
      customer,
      assignedTo: assignedUser,
      priority: priority || "medium",
    });

    
    await newCase.populate("customer", "name contactInfo status");
    await newCase.populate("assignedTo", "username role");

    res.status(201).json({
      message: "Case created successfully",
      case: newCase,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error creating case",
      error: error.message,
    });
  }
};


export const updateCase = async (req, res) => {
  try {
    const { id } = req.params;
    const { customer, assignedTo, priority } = req.body;

    const existingCase = await caseModel.findById(id);
    if (!existingCase) {
      return res.status(404).json({ message: "Case not found" });
    }

   
    if (
      req.user.role === "staff" &&
      existingCase.assignedTo.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "Update failed: you are not authorized to modify this case.",
      });
    }

   
    if (customer) {
      const existingCustomer = await customerModel.findById(customer);
      if (!existingCustomer) {
        return res.status(404).json({ message: "Customer not found" });
      }
      existingCase.customer = customer;
    }

 
    if (assignedTo && req.user.role === "admin") {
      existingCase.assignedTo = assignedTo;
    }

 
    if (priority) {
      existingCase.priority = priority;
    }

    const updatedCase = await existingCase.save();

    const populatedCase = await updatedCase
      .populate("customer", "name contactInfo status")
      .populate("assignedTo", "username role");

    res
      .status(200)
      .json({ message: "Case updated successfully", case: populatedCase });
  } catch (error) {
    res.status(500).json({ message: "Error updating case", error: error.message });
  }
};
