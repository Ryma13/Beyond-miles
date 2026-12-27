import './Profile.css'
export default function Profile({ user }) {
  console.log(user);
  return (
    <>
    <p>welcome {user.name}</p>
    <img src="LoginImg.jpeg" alt="indispo" />
      
    </>
  );
}
