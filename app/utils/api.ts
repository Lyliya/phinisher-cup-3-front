export const register = async (code: string) => {
  const config = useRuntimeConfig();

  return await $fetch<RegisterResponse>("/user/register", {
    baseURL: config.public.apiBase,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: { code },
  });
};

export const getUserInfo = async (tokenValue: string | null | undefined): Promise<RegisterResponse> => {
  const config = useRuntimeConfig();

  if (!tokenValue) {
    throw new Error("No token provided");
  }

  return await $fetch<RegisterResponse>("/user/me", {
    baseURL: config.public.apiBase,
    headers: {
      'Authorization': `Bearer ${tokenValue}`
    }
  });
};


export const updateUserInfo = async () => {
  const userStore = useUserStore();
  const { user, token } = storeToRefs(userStore);

  const userInfo = await getUserInfo(token.value);
  
  user.value = {
      id: userInfo.id,
      name: userInfo.twitch_name,
      display_name: userInfo.name,
      profile_pic: userInfo.profile_pic,
      role: userInfo.role,
      twitch_id: userInfo.twitch_id,
  };
};