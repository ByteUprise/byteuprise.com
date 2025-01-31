import payload from "payload";

export const getInternships = async () => {
  try {
    const internships = await payload.find({
      collection: "internships", // Match the slug in the collection
    });

    return internships.docs; // Returns the internship documents
  } catch (error) {
    console.error("Error fetching internships:", error);
    throw error;
  }
};
