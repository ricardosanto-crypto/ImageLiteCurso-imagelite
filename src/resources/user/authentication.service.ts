import { AccessToken, Credentials, User, UserSessionToken } from './users.resources'
import { jwtDecode } from 'jwt-decode'
import type { JwtPayload } from 'jwt-decode'

class AuthService{
    //baseURL: string = process.env.NEXT_PUBLIC_API_URL + '/v1/users';
    baseURL: string = "http://localhost:8080/v1/users";

    static AUTH_PARAM: string = "_auth";

    async authenticate(credentials: Credentials) : Promise<AccessToken>{
        const response = await fetch(this.baseURL + "/auth", {
            method: 'POST',
            body: JSON.stringify(credentials),
            headers: {
                "Content-Type": "application/json"
            }
        });
        
        console.log("Response Auth.authenticate: ", response);
        
        if(response.status == 401){
            throw new Error("User or password incorrect!");
        }

        return await response.json();
    }

    async save(user: User) : Promise<void>{
        const response = await fetch(this.baseURL, {
            method: 'POST',
            body: JSON.stringify(user),
            headers: {
                "Content-type": "application/json"
            }
        });

        console.log("REsponse Auth.save: ", response);

        if(response.status == 409){
            const responseError = await response.json();        
            throw new Error(responseError.error);
        }
    }

    initSession(token: AccessToken){
        if(token.accessToken){
            //const decodeToken = jwtDecode<JwtPayload & { name?: string }>(token.accessToken);
            const decodeToken: any = jwtDecode(token.accessToken);

            console.log("DECODED TOKEN: ", decodeToken);

            const userSessionToken: UserSessionToken = {
                accessToken: token.accessToken,
                email: decodeToken.sub,
                name: decodeToken.name,
                expiration: decodeToken.exp
            }

            this.setUserSesion(userSessionToken);
        }    
    }

    setUserSesion(userSessionToken: UserSessionToken){
        try{
            localStorage.setItem(AuthService.AUTH_PARAM, JSON.stringify(userSessionToken));
        }catch(error){

        }
    }

    getUserSession() : UserSessionToken | null {
        
        try{
            const authString = localStorage.getItem(AuthService.AUTH_PARAM);

            //verifica se tem o token
            if(!authString){
                return null;
            }

            const token: UserSessionToken = JSON.parse(authString);

            return token;
        }catch(error){
            return null;
        }
    }

    isSessionValid() : boolean {
        const userSession:  UserSessionToken | null = this.getUserSession();

        if(!userSession){
            return false;
        }

        const expiration: number | undefined = userSession.expiration;

        if(expiration){
                
            const expirationDateInMillis = expiration * 1000;
            console.log("EXPIRATION DATE IN MILLIS: ", expirationDateInMillis);
            
            if(new Date() < new Date(expirationDateInMillis)){
                return true;
            }
            
            //elimina tokens já vencidos para não aparecer o header com nome de outro usuário
            this.invalidateSession();             
        }


        return false;
    }

    //remove da sessão o usuário tirando do localstorge o token
    invalidateSession() : void {
        try{
            localStorage.removeItem(AuthService.AUTH_PARAM);
        }catch(error){

        }
    }
}



export const useAuth = () => new AuthService();