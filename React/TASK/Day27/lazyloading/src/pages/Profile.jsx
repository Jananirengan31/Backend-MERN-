import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Profile = () => {

    const { theme } = useContext(ThemeContext);

    return (

        <div className={`min-h-screen p-8 ${
            theme === "dark"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-900"
        }`}>

            <h1 className="text-2xl font-bold">
                Profile Page
            </h1>

            <p className="mt-3">
                This page shares the global theme.
            </p>

        </div>
    );
};

export default Profile;