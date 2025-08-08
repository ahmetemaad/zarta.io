
# Zarta (Root App dir)
- Next.js project using the **/app** directory at the project root (not /src), to avoid build errors.
- Mock generation so the flow works without any external services.

## Deploy
1) Upload these files to a new GitHub repo.
2) In Vercel → Add New → Project → Import Git Repository → Deploy.
3) You’ll get a live URL.

If Vercel ever asks for a **Root Directory**, choose `/` (the top level).
