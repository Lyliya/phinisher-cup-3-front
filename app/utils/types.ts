export type User = {
    id: string,
    name: string,
    twitch_id: number,
    profile_pic: string,
    display_name: string,
    role: string,
}

export type RegisterResponse = {
    name: string,
    twitch_name: string,
    profile_pic: string,
    access_token: string,
    role: string,
    id: string,
    twitch_id: number,
}

export type Run = {
}

export type LeaboardDetailResponse = {
    id: string,
    name: string,
    runs: Run[]
}