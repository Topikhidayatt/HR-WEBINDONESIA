import { useSelector } from "react-redux";
import { memoizedUserSelector } from '../store/reducers/authSlice';

const useAccess = () => {
    const user = useSelector(memoizedUserSelector);

    const isGranted = (access) => {
        if (!access) return false;

        if (Array.isArray(access)) {
            return access.some(privilege => user?.privileges.includes(privilege));
        }

        return user?.privileges.includes(access);
    };

    return { isGranted, canAccess: isGranted };
};

export default useAccess;
