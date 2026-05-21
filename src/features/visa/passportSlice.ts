import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface PassportFormData {
  fullName: string;
  passportNumber: string;
  nationality: string;
  passportType: string;
  issueDate: string;
  expiryDate: string;
  placeOfIssue: string;
}

const initialState: PassportFormData = {
  fullName: "",
  passportNumber: "",
  nationality: "",
  passportType: "",
  issueDate: "",
  expiryDate: "",
  placeOfIssue: "",
};

const passportSlice = createSlice({
  name: "passport",
  initialState,
  reducers: {
    updatePassportForm: (
      state,
      action: PayloadAction<Partial<PassportFormData>>
    ) => {
      return { ...state, ...action.payload };
    },
    resetForm: () => initialState,
  },
});

export const { updatePassportForm, resetForm } = passportSlice.actions;
export default passportSlice.reducer;
