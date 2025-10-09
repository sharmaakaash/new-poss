import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot be more than 1000 characters']
    },
    features: {
      type: [String],
      default: []
    },
    technologies: {
      type: [String],
      default: []
    },
    images: {
      type: [String],
      default: []
    },
    status: {
      type: String,
      enum: ['planning', 'in-progress', 'completed', 'archived'],
      default: 'planning'
    },
    category: {
      type: String,
      enum: ['pos', 'hardware', 'software', 'other'],
      default: 'pos'
    },
    demoUrl: {
      type: String,
      trim: true
    },
    githubUrl: {
      type: String,
      trim: true
    },
    startDate: {
      type: Date
    },
    endDate: {
      type: Date
    },
    isPublished: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes for better query performance
projectSchema.index({ status: 1 });
projectSchema.index({ category: 1 });
projectSchema.index({ isPublished: 1 });
projectSchema.index({ createdAt: -1 });

// Virtual for project duration
projectSchema.virtual('duration').get(function() {
  if (this.startDate && this.endDate) {
    const diff = this.endDate - this.startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${days} days`;
  }
  return null;
});

const Project = mongoose.model('Project', projectSchema);

export default Project;

