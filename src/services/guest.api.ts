import type { Guest } from '@/types/guest';
import {api} from './http'; 

export const guestApi = {
    async getGuests(){
        const response = await api.get<any[]>('/guests')
        return response.data;
    },
    async getGuest(uuid: string){
        const response = await api.get(`/guest/${uuid}`)
        return response.data;
    },
    async createGuest(guest: Partial<Guest>){
        const response = await api.post('/guest', guest)
        return response.data;
    },
    async updateGuest(uuid:string, guest:Partial<Guest>){
        const response = await api.put(`/guest/${uuid}`, guest)
        return response.data;
    },

    async deleteGuest(uuid: string){
        await api.delete(`/guest/${uuid}`)
    }

}