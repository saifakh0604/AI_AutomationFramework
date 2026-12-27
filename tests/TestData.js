export const userData = (env)=>{
    if(env === 'qa'){
        return {
            email : 'saifakh06@gmail.com',
            password:'Saif@0604',
            invalidEmailPassError : 'Invalid email or password'
        }
    }else if(env === 'uat'){
        return {
            //..
        }
    }else if(env == 'prod'){
        return {
            //..
        }
    }
}