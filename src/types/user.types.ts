// กำหนด Type ทั้งหมดไว้ที่นี่
export interface User {
    id: number;     // ← Auto-generate
    name: string;
    email: string;
    age: number | null;
}

export interface CreateUserDTO {
    name: string;       // required        
    email: string;      // required   
    age?: number;       // optional
}

export interface UpdateUserDTO {
    name?: string;
    email?: string;
    age?: number;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    count?: number;
    message?: string;
    error?: string;
    statusCode?: number;
}

