// import { AuthState, User } from "@/interfaces/interface";
import Cookies from 'js-cookie';

// export const loadAuthState = ()=> {
//   try {
//     const accessToken = localStorage.getItem("accessToken");
//     const refreshToken = localStorage.getItem("refreshToken");
//     const userJson = localStorage.getItem("user");

//     if (!accessToken || !refreshToken || !userJson) {
//       return undefined;
//     }

//     const user = JSON.parse(userJson) as User;

//     return {
//       accessToken,
//       refreshToken,
//       user,
//     };
//   } catch (err) {
//     console.error("Failed to load auth state:", err);
//     return undefined;
//   }
// };



// export const setLocalState = ({
//   accessToken,
//   refreshToken,
//   user,
// }: {
//   accessToken: string;
//   refreshToken: string;
//   user: User | null;
// }) => {
//   try {
    
//     localStorage.setItem("accessToken", accessToken);
//     localStorage.setItem("refreshToken", refreshToken);
//     localStorage.setItem("user", JSON.stringify(user)); // <-- must stringify object!

//     return {
//       accessToken,
//       refreshToken,
//       user,
//     };
//   } catch (err) {
//     console.error("Failed to save auth state to localStorage:", err);
  
//     return {
//       accessToken: "",
//       refreshToken: "",
//       user: { id: 0, username: "", email: "", role: "" },
//     };
//   }
// };

// export const clearItem = () => {
//   localStorage.removeItem("accessToken");
//   localStorage.removeItem("refreshToken");
//   localStorage.removeItem("user");
// };


import { AuthState, User } from "@/interfaces/interface";

// Utility functions for cookies
//  export const setCookie = (name: string, value: string) => {

//   document.cookie = name + "=" + (value || "")+"; path=/; samesite=none";
// };

export const setCookie = (name: string, value: string, days = 7) => {
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=lax; Secure=false`;
};

export const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
};

 export const deleteCookie = (name: string) => {
  document.cookie = `${name}=; Max-Age=0; path=/; samesite=none`;
};

export const loadAuthState = (): AuthState | undefined => {
  try {
    const accessToken = getCookie("accessToken");
    const refreshToken = getCookie("refreshToken");
    const userJson = getCookie("user");

    if (!accessToken || !refreshToken || !userJson) {
      return undefined;
    }

    const user = JSON.parse(userJson) as User;

    return {
      access : accessToken ,
      refresh : refreshToken,
      user,
    };
  } catch (err) {
    console.error("Failed to load auth state:", err);
    return undefined;
  }
};

export const setLocalState = ({
  accessToken,
  refreshToken,
  user,
}: {
  accessToken: string;
  refreshToken: string;
  user: User | null;
}) => {
  try {
    setCookie("accessToken", accessToken);
    setCookie("refreshToken", refreshToken);
    setCookie("user", JSON.stringify(user)); 

    return {
      accessToken,
      refreshToken,
      user,
    };
  } catch (err) {
    console.error("Failed to save auth state to cookies:", err);
  
    return {
      accessToken: "",
      refreshToken: "",
      user: { id: 0, username: "", email: "", role: "" },
    };
  }
};

export const clearItem = () => {
  Cookies.remove("accessToken", { path: "/" });
Cookies.remove("refreshToken", { path: "/" });
Cookies.remove("user", { path: "/" });

};