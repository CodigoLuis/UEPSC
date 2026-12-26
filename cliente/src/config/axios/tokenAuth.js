import clienteAxios from './clienteAxios';

const tokenAuth = token => {
    
    if(token) {
        
        clienteAxios.defaults.headers.common['uptos-auth-token'] = token;
    } 
    // else {
    //     delete clienteAxios.defaults.headers.common['Authorization'];
    // }

    // api.defaults.headers.common["Authorization"] = "Bearer " + this.token;
}
 
export default tokenAuth;