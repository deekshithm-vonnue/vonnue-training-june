import { resolve } from "node:dns"

type IsArray<T> =  T extends any[]? true:false
type Flatten<T> = T extends Array<infer Item>? Item:T
type Awaiteds<T> = T extends Promise<infer U>? Awaiteds<U>:T
type ReturnTypes<T> = T extends (...args:any[])=>infer R? R: T
type Parameter<T> = T extends (...args: infer R)=>any? R : T
//Excepted true
type Test1= IsArray<number[]>
//Evaluates false
type Test2 = IsArray<number>
//Always assign true
let a : Test1 = true
//Always assign false
let b: Test2 = false

function greets(name:string,age:number):string{
    return `Hello + ${name}`
}

type GreetsReturnType = ReturnTypes<typeof greets>
type GreetsParameterType = Parameter<typeof greets>

let array =  [["hello"]]
let flatten: Flatten<typeof array>

let promise = new Promise<number[]>((resolve,reject)=>{
    let a =[1,24]
    resolve(a)
    reject(()=>"hello")
})
type PromiseType = Awaiteds<typeof promise>