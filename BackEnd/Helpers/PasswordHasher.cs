using Microsoft.AspNetCore.Cryptography.KeyDerivation;

namespace BackEnd.Helpers
{
    public static class PasswordHasher
    {
        public static string HashPassword(string password)
        {
            return Convert.ToBase64String(KeyDerivation.Pbkdf2(
                password: password,
                salt: Array.Empty<byte>(), // sama mis UsersRepo
                prf: KeyDerivationPrf.HMACSHA256,
                iterationCount: 100000,
                numBytesRequested: 256 / 8));
        }
    }
}