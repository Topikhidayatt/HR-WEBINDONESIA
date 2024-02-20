import { useSelector } from "react-redux";
import { memoizedUserSelector } from '../store/reducers/authSlice';

const useAccess = () => {
    const user = useSelector(memoizedUserSelector);
    // console.log(user?.privileges);

    const isGranted = (access) => {
        if(access && user?.privileges.includes(access)) {
            return true;
        }
        return false;
    }

    return { isGranted };
};

export default useAccess;