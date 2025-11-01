import { useContext } from "react";
import AuthContext from "../../providers/AuthContext";
import BannerCarousel from "../../components/shared/bannerCarousel/BannerCarousel";


const Home = () => {
    const {user} = useContext(AuthContext);
    return (
        <div>
            <h1 className='text-4xl font-bold'>This is home Page. {user?.email}</h1>
            <BannerCarousel />
        </div>
    );
};

export default Home;