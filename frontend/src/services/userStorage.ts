// src/services/userStorage.ts

const USER_ID_KEY = "loan_user_id";

export const saveUserId = (userId: string): void => {
  if (typeof window === "undefined") {
    return;
  }

  if (!userId) {
    console.error("❌ Cannot save empty userId");
    return;
  }

  localStorage.setItem(USER_ID_KEY, userId);

  console.log(
    "✅ USER ID STORED 👉",
    localStorage.getItem(USER_ID_KEY)
  );
};

export const getUserId = (): string | null => {
  if (typeof window === "undefined") {
    return null;
  }

  const userId = localStorage.getItem(USER_ID_KEY);

  console.log("🔎 USER ID FROM STORAGE 👉", userId);

  return userId;
};

export const clearUserId = (): void => {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(USER_ID_KEY);
};