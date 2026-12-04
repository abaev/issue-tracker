import { verifyJWT } from '#server/utils/jwt.ts';

// Обновление JWT
export default defineEventHandler(async (event) => {
  const refresh = getCookie(event, 'refresh');

  if(!refresh) {
    
  }
});