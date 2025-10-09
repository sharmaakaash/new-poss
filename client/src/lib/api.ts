// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Contact Form Submission
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  purpose?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: {
    message: string;
  };
}

/**
 * Submit contact form
 */
export const submitContactForm = async (data: ContactFormData): Promise<ApiResponse<any>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || 'Failed to submit contact form');
    }

    return result;
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw error;
  }
};

/**
 * Get all projects
 */
export const getProjects = async (): Promise<ApiResponse<any>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/projects`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || 'Failed to fetch projects');
    }

    return result;
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
};

/**
 * Get project by ID
 */
export const getProjectById = async (id: string): Promise<ApiResponse<any>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || 'Failed to fetch project');
    }

    return result;
  } catch (error) {
    console.error('Error fetching project:', error);
    throw error;
  }
};

