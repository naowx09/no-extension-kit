# Signing

Never commit `.p12`, passwords, private keys or tokens. Use GitHub Actions secrets or an approved secret store. Verify generated signatures and publish SHA256 hashes. Signing implementation is project-specific and should only be added after a working Dev baseline exists.
