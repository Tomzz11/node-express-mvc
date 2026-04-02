import { User, ApiResponse } from "../types/user.types";

class UserView {
  // แสดง User คนเดียว
  static renderUser(user: User): ApiResponse<User> {
    return {
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        age: user.age,
      },
    };
}


 // แสดง User หลายคน
static renderUsers(users: User[]): ApiResponse<User[]> {
    return {
        success: true,
        count: users.length,
        data: users.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            age: user.age,
        })),
        };
    }

    // แสดง Error 
    static renderError(
        message: string,
        statusCode: number = 400
    ): ApiResponse<null> {
        return {
            success: false,
            error: message,
            statusCode,
        };
    }
        
    // แสดงข้อความ Success พร้อม Data
    static renderSuccess<T>(data: T, message?: string): ApiResponse<T> {
        return {
            success: true,
            data,
            message,
        };
    }
}

export default UserView;