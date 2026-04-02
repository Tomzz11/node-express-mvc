import { User, CreateUserDTO, UpdateUserDTO } from "../types/user.types";

// จำลอง Database 
const users: User[] = [
    { id: 1, name: "Somchai", email: "somchai@example.com", age: 25 },
    { id: 2, name: "Somying", email: "somying@example.com", age: 30 },
];

class UserModel {
    // ดึง User ทั้งหมด
    static getAll(): User[] {
        return users;
    }

    // ดึง User ตาม ID
    static getById(id: number): User | undefined {
        return users.find((user) => user.id === id);
    }

    // สร้าง User ใหม่
    static create(data: CreateUserDTO): User {
        // Validation
        if (!data.name || !data.email) {
            throw new Error("Name and Email are required");
        }
        if (!data.email.includes("@")) {
            throw new Error("Invalid email format");
        }

        const newUser: User = {
            id: users.length + 1,
            name: data.name,
            email: data.email, 
            age: data.age ?? null,
        };

        users.push(newUser);
        return newUser;
    }

    // อัพเดต User
    static update(id: number, data: UpdateUserDTO): User {
        const index = users.findIndex((u) => u.id === id);
        if (index === -1) throw new Error("User not found"); 

        users[index] = { ...users[index], ...data };
        return users[index];
    }

    // ลบ User
    static delete(id: number): User {
        const index = users.findIndex((u) => u.id ===id);
        if (index === -1) throw new Error("User not found"); 
        
        return users.splice(index, 1)[0];
    }
}

export default UserModel;

