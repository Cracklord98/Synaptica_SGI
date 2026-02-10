using System;
using BCrypt.Net;

namespace PasswordHelper
{
    class Program
    {
        static void Main(string[] args)
        {
            try
            {
                string hash = "$2a$11$bfIDtLD1BZlpvmoyt25eH.oqIRE1pKaIuXL3VPTgUFVqGP6ENsLNK";
                string[] candidates = { "password", "password123", "pasword123", "admin", "123456", "Synaptica", "Start123", "P@ssword1" };

                Console.WriteLine($"Testing hash: {hash}");

                foreach (var pass in candidates)
                {
                    bool matches = BCrypt.Net.BCrypt.Verify(pass, hash);
                    Console.WriteLine($"Trying '{pass}': {matches}");
                    if (matches)
                    {
                        Console.WriteLine($"!!! MATCH FOUND: {pass} !!!");
                    }
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.ToString());
            }
        }
    }
}
