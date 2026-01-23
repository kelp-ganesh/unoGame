export type SIGNUP_REQUEST_TYPE = {
  name: string;
  email: string;
  password: string;
  avatarId: string;
};

 

export type SIGNIN_REQUEST_TYPE = { email: string; password: string };

export type SIGNUP_RESPONSE_TYPE = {
  status: boolean;
  desc: string;
};

type SIGNIN_SUCCESS_RESPONSE = {
  status: boolean;
  access_token: string;
};
type SIGN_FAILURE_RESPONSE = {
  status: boolean;
  error: string;
};

export type JWT_PAYLOAD = {
  userId: string;
  email: string;
};
export type SIGNIN_RESPONSE_TYPE = SIGNIN_SUCCESS_RESPONSE &
  SIGN_FAILURE_RESPONSE;
