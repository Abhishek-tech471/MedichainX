import { create } from 'zustand';
import type { UserRole } from '../types';
const roles: UserRole[] = ['Administrator','Doctor','Patient','Hospital','Manufacturer','Distributor','Pharmacy','Laboratory','Regulator'];
interface AppState { role: UserRole; setRole:(role:UserRole)=>void; }
const initialRole = (localStorage.getItem('medichainx-role') as UserRole) || 'Administrator';
export const useAppStore = create<AppState>((set)=>({role:roles.includes(initialRole)?initialRole:'Administrator',setRole:(role)=>{localStorage.setItem('medichainx-role',role);set({role});}}));
