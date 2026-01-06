//! Infer types

// let userName = "Debug media";
// let subscribers = 30_000;


//////////////////////////////////////////////////////////////////////////////////


//! Defining types (Explicit types)

// let userName: string = "Debug";
// let subscribers: number = 30_000;
// let isSubscribed: boolean = true;
// let skills: string[] = ["JS", "css", "ts"];
// let count: number[] = [1,2,3,4];
// let emptyArray: [] = [];
// let userDetail: { name: string, age: number, salary: number } = {
//     name: "shefin",
//     age: 24,
//     salary: 100,
// };

// userDetail.age = 20


//////////////////////////////////////////////////////////////////////////////////


//! Interface

// let userDetail1: { name: string, age: number, salary: number} = {
//     name: "shefin",
//     age: 24,
//     salary: 50000
// }

// interface Details {
//     name: string;
//     age: number;
//     salary: number;
//     getName: () => void;
// } 

// let userDetail: Details = {
//     name: "shefin",
//     age: 24,
//     salary: 100,
//     getName(){
//         console.log(this.name);
//     }
// };

// let adminDetail: Details = {
//     name: "shefin",
//     age: 24,
//     salary: 100,
//     getName(){
//         console.log(this.age);
        
//     }
// };


//////////////////////////////////////////////////////////////////////////////////


//! Type

// type Details = {
//     name: string;
//     age: number;
//     salary: number;
//     getName: () => void;
// };

// let userDetail: Details = {
//     name: "shefin",
//     age: 24,
//     salary: 100,
//     getName(){
//         console.log(this.name);
//     }
// };


//////////////////////////////////////////////////////////////////////////////////


//! Union/optional 

// type Details = {
//     name: string;
//     age: number | string;  //or operator
//     salary: number;
//     getName?: () => void;  //to make optional use this - ? 
// }

// let userDetail: Details = {
//     name: "shefin",
//     age: "24",
//     salary: 100,
// };

// let skills: (string | number | boolean)[] = ["JS", "css", "ts", 10, 20, 30, true];


//////////////////////////////////////////////////////////////////////////////////


// type Details = {
//     name: string;
//     age: number | string;  //or operator
//     salary: number;
//     getName?: () => void;  //to make optional use this - ? 
// }

// let userDetail: Details = {
//     name: "shefin",
//     age: "24",
//     salary: 100,
// };

// let adminDetail: Details = {
//     name: "shefin",
//     age: 24,
//     salary: 100,
//     getName(){
//         console.log(this.age);       
//     }
// };

// function getUserName(userDetail : Details) : string {
//     return userDetail.name;
// }

// const newValue = getUserName(userDetail);

// function getUserName(userDetail : Details) : void {
//     console.log(userDetail.name);        //return nothing
// }

// const newValue = getUserName(userDetail);


//////////////////////////////////////////////////////////////////////////////////


//! Named types

// type StatusType = "pending" | "completed" | "failed" | "";
// type ToggleSwitch = "on" | "off";

// let currenStatus: StatusType = "";
// let toggleSwitch: ToggleSwitch = "off";


// toggleSwitch = true

//////////////////////////////////////////////////////////////////////////////////


//! Function overloading

// function add(num1:any,  num2: any): any {
//     if(typeof num1 === "string" || typeof num2 === "string"){
//         return num1 + "" + num2;
//     }
//     return num1 + num2;
// }


// function add(num1: number, num2: number): number;
// function add(num1: string, num2: string): string;
// function add(num1:any,  num2: any): any {
//     return num1 + num2;
// }

// add(2, 2);
// add("2", "2");


//////////////////////////////////////////////////////////////////////////////////


//! Generics

// function getAge<T>(age: T): T {
//     return age
// }

// getAge<string>("20");
// getAge<number>(20)

 
// type UserDetail = {
//     name: string;
//     age: number;
// };

// type AdminDetail = UserDetail & {
//     role: string
// };

// interface UserDetail  {
//     name: string;
//     age: number;
// };

// interface AdminDetail extends UserDetail  {
//     role: string
// };

// const userDetail: UserDetail = {
//     name: "Debug Media",
//     age: 20,
// }

// const adminDetail: AdminDetail = {
//     name: "Debug Media",
//     age: 20,
//     role: "admin",
// }

// function getDetails<T>(details: T): T{
//     return details;
// }

// const userValue = getDetails<UserDetail>(userDetail);
// const adminValue = getDetails<AdminDetail>(adminDetail);

// userValue.age
// adminValue.name


//////////////////////////////////////////////////////////////////////////////////


//! enums

// type StatusType = "peding" |"completed" | "failed";

// enum StatusType {
//     PENDING = "pending", 
//     COMPLETED = "completed",
//     FAILED = "failed"
// }

// function getStatus(orderID: string, status: StatusType){
//     console.log(orderID, "==", status);
// }

// getStatus("12345", StatusType.COMPLETED);


//////////////////////////////////////////////////////////////////////////////////

  
//! as const


// let userName = "debug media" as const;

// userName = "debug media"

//////////////////////////////////////////////////////////////////////////////////

//! keyof typeof

const StatusType = {
    PENDING: "pending",
    COMPLETED: "completed", 
    FAILED: "failed",
}

function getStatus(orderID: string, status: keyof typeof StatusType){
    console.log(orderID, "==", status); 
}

getStatus("12345", "COMPLETED");


//////////////////////////////////////////////////////////////////////////////////

//! Utility types

type Users = {
    name: string;
    age: number;
    salary: 40000
    number: 9876543210
};

// const userDetails: Readonly<Users> = {
//     name: "Debug media",
//     age: 20,
// }
// const userDetails: Required<Users> = {
//     name: "Debug media",
//     age: 20,
// };

// const user: Pick<Users, "name" | "age"> = {
//     name: "debug media",
//     age: 20,
// }

// const user: Omit<Users, "salary"> = {
//     name: "debug media",
//     age: 20,
// }


// type Food = {
//     KFC: string;
//     PIZZA: string;
//     CHICKEN: string;
// };

// type Food = Record<string, string>;
// type Food = {
//     [index:string]: any;
// };

// const food:Food = {
//     PIZZA: "sdas",
//     CHICKEN: {
//         ssd: "sds",
//     },
// };


//! any/unknown/never/void/null


let userName: unknown = "SHEFIN";  // data beign fetched from API;

const newValue = userName as string 


function throwError(message:string): never {
    throw new Error(message);
}

function logMessage(message:string): void {
    console.log(message);
}

type User = {
    name: string;
    getUsername: () => number;
};


const currentObject: User = {
    name: "shefin",
    getUsername(){
        return 2
    },
}