import { ApiError } from '../middleware/errorHandler.js';
import Contact from '../models/Contact.model.js';

/**
 * Create new contact submission
 */
export const createContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message, purpose } = req.body;

    // Get IP address and user agent
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('user-agent');

    // Create contact entry
    const contact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
      purpose,
      ipAddress,
      userAgent
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for contacting us! We will get back to you soon.',
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        createdAt: contact.createdAt
      }
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return next(new ApiError(400, messages.join(', ')));
    }
    next(error);
  }
};

/**
 * Get all contact submissions (Admin only - for future use)
 */
export const getAllContacts = async (req, res, next) => {
  try {
    const { status, limit = 50, page = 1 } = req.query;

    // Build filter object
    const filter = {};
    if (status) filter.status = status;

    // Calculate pagination
    const skip = (page - 1) * limit;

    const contacts = await Contact.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Contact.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: contacts.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: contacts
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get contact by ID (Admin only - for future use)
 */
export const getContactById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findById(id);

    if (!contact) {
      throw new ApiError(404, `Contact with id ${id} not found`);
    }

    // Mark as read if it's new
    if (contact.status === 'new') {
      contact.status = 'read';
      await contact.save();
    }

    res.status(200).json({
      success: true,
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update contact status (Admin only - for future use)
 */
export const updateContactStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['new', 'read', 'replied', 'archived'].includes(status)) {
      throw new ApiError(400, 'Invalid status value');
    }

    const contact = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!contact) {
      throw new ApiError(404, `Contact with id ${id} not found`);
    }

    res.status(200).json({
      success: true,
      message: 'Contact status updated successfully',
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete contact (Admin only - for future use)
 */
export const deleteContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      throw new ApiError(404, `Contact with id ${id} not found`);
    }

    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get contact statistics (Admin only - for future use)
 */
export const getContactStats = async (req, res, next) => {
  try {
    const total = await Contact.countDocuments();
    const newContacts = await Contact.countDocuments({ status: 'new' });
    const readContacts = await Contact.countDocuments({ status: 'read' });
    const repliedContacts = await Contact.countDocuments({ status: 'replied' });
    const archivedContacts = await Contact.countDocuments({ status: 'archived' });

    // Get contacts by purpose
    const byPurpose = await Contact.aggregate([
      {
        $group: {
          _id: '$purpose',
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        total,
        byStatus: {
          new: newContacts,
          read: readContacts,
          replied: repliedContacts,
          archived: archivedContacts
        },
        byPurpose: byPurpose.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {})
      }
    });
  } catch (error) {
    next(error);
  }
};

