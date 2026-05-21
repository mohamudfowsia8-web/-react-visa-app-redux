import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface VisaFormData {
  fullName: string;
  passportNumber: string;
  nationality: string;
  visaType: string;
}

const initialState: VisaFormData = {
  fullName: "",
  passportNumber: "",
  nationality: "",
  visaType: "",
};

const visaSlice = createSlice({
  name: "visa",
  initialState,
  reducers: {
    updateVisaForm: (state, action: PayloadAction<Partial<VisaFormData>>) => {
      return { ...state, ...action.payload };
    },
    resetForm: () => initialState,
  },
});

export const { updateVisaForm, resetForm } = visaSlice.actions;
export default visaSlice.reducer;
