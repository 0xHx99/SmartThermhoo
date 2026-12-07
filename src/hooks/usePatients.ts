import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as api from '../lib/api';
import type { CreatePatientInput } from '../types';

export function usePatients() {
  return useQuery({ queryKey: ['patients'], queryFn: api.fetchPatients });
}

export function usePatient(id: string) {
  return useQuery({ queryKey: ['patient', id], queryFn: () => api.fetchPatient(id), enabled: !!id });
}

export function useRecords(patientId: string) {
  return useQuery({
    queryKey: ['records', patientId],
    queryFn: () => api.fetchRecords(patientId),
    enabled: !!patientId,
  });
}

export function useCreatePatient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.createPatient,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] }),
  });
}

export function useUpdatePatient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: CreatePatientInput }) => api.updatePatient(id, input),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ['patient', vars.id] });
      qc.invalidateQueries({ queryKey: ['patients'] });
    },
  });
}

export function useMeasureDevice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.measureDevice,
    onSuccess: (rec) => {
      qc.invalidateQueries({ queryKey: ['records', rec.patientId] });
      qc.invalidateQueries({ queryKey: ['patient', rec.patientId] });
      qc.invalidateQueries({ queryKey: ['patients'] });
    },
  });
}

export function useAddRecord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.addRecord,
    onSuccess: (rec) => {
      qc.invalidateQueries({ queryKey: ['records', rec.patientId] });
      qc.invalidateQueries({ queryKey: ['patient', rec.patientId] });
      qc.invalidateQueries({ queryKey: ['patients'] });
    },
  });
}

export function useDeletePatient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.deletePatient,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] }),
  });
}
