import useAdmin from "../../../../hooks/useAdmin";


const AdminHome = () => {
    const [isAdmin] = useAdmin()
    console.log(isAdmin);
    
    return (
        <div>
            <h1>Admin home {isAdmin}</h1>
        </div>
    );
};

export default AdminHome;