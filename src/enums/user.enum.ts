import { GraphQLEnumType } from "graphql"

export enum GenderEnum{
    MALE,
    FEMALE
}
export enum AccessEnum{
    USER=0,
    ADMIN=1
}
export const AcceptTypedEnum={
    image:["image/png","image/jpg"],
    pdf:["application/pdf"]
}
export enum OtpType {
    CONFIRM_EMAIL = "confirmEmail",
    FORGET_PASSWORD = "forgetPassword"
}
export const GraphQLEnum=new GraphQLEnumType({
    name:"gender",
    values:{
        Male:{value:GenderEnum.MALE},
        FeMale:{value:GenderEnum.FEMALE},
    }
})