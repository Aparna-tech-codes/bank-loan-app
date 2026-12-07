import axios from 'axios';

const API_URL =
  'http://localhost:3001';

export interface RegisterUserData {
  name?: string;
  email?: string;
  mobile: string;
  currentAddress: string;
  permanentAddress: string;
}

export interface UserResponse {
  id: string;
  name?: string | null;
  email?: string | null;
  mobile: string;
  currentAddress: string;
  permanentAddress: string;
  createdAt: string;
}

export const registerUser = async (
  data: RegisterUserData,
): Promise<UserResponse> => {
  const response =
    await axios.post<UserResponse>(
      `${API_URL}/user/register`,
      data,
    );

  return response.data;
};