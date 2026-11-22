import {api} from './http';
import type { User } from '@/types/user';

export const usersApi = {
    async getUsers(){
        const response = await api.get<any[]>("/users")
        return response.data;
    },
    async createUser(user:Partial<User>){
        const response = await api.post<any>('/users', user)
        return response.data;
    },
    async updateUser(uuid:string, user: Partial<User>){
        const response = await api.put<User>(`/users/${uuid}`, user)
        return response.data;
    },
    
    
}