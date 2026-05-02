import axios from 'axios';

const API_URL = 'https://mock.apidog.com/m2/825221-804791-default/14514390';

export const fetchKependudukanData = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching kependudukan data:', error);
    throw error;
  }
};

const kependudukanAPI = {
  fetchKependudukanData
};

export default kependudukanAPI;