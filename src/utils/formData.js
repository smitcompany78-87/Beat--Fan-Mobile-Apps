/**
 * FormData Utilities
 * FormData helpers for file uploads
 */

export const createFormData = data => {
  const formData = new FormData();

  Object.keys(data).forEach(key => {
    const value = data[key];

    if (value !== null && value !== undefined) {
      if (value instanceof Object && !(value instanceof Date)) {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, value);
      }
    }
  });

  return formData;
};

export const appendFile = (formData, key, file) => {
  if (file && file.uri) {
    formData.append(key, {
      uri: file.uri,
      type: file.type || 'image/jpeg',
      name: file.name || 'photo.jpg',
    });
  }
};

export const buildWorkoutFormData = (workoutData, images = []) => {
  const formData = createFormData(workoutData);

  images.forEach((image, index) => {
    appendFile(formData, `images[${index}]`, image);
  });

  return formData;
};

export const buildJournalFormData = (journalData, image = null) => {
  const formData = createFormData(journalData);

  if (image) {
    appendFile(formData, 'image', image);
  }

  return formData;
};

export default {
  createFormData,
  appendFile,
  buildWorkoutFormData,
  buildJournalFormData,
};
