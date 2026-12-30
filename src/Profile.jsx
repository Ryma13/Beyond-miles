import './Profile.css'
export default function Profile({ user }) {
  return (
    <>
    {
        user.name===''?(
        <p>New to Beyond Miles ? <br></br>  Sign up using the Link above </p>

        ):
        (<>
         <p>welcome {user.name}</p> 
         {/* <img src="LoginImg.jpeg" alt="indispo" /> */}
          <p>Your email :{user.email}</p>
         </>
         )
        
    }
    </>
  );
}
