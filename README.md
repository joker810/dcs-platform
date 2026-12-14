# DcsPlatform

## Development server
# nx workspace
To start a local development server, run:

```bash
pnpm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

# Generate angular library with nx (remove --dry-run if output preview looks good to generate actual lib)

```bash
pnpm nx g @nx/angular:library libs/hmi.plugin.alarms \
  --name=hmi.plugin.alarms \
  --importPath=@hmi/plugin-alarms \
  --buildable \
  --tags="type:feature,scope:alarms" \
  --dry-run
```

# Generate angular application with nx (remove --dry-run if output preview looks good to generate actual app)

```bash
pnpm nx g @nx/angular:application apps/plugin.alarms.remote \
  --name=plugin.alarms.remote \
  --routing \
  --style=scss \
  --tags="type:app,scope:alarms" \
  --bundler=esbuild \
  --dry-run
```
# Initialize native fedration on new host or remote.(Once generated (without --dry-run), convert it into a Native Federation host and remote on its own port (e.g., 4202 or 4200 for host))

```bash
pnpm nx g @angular-architects/native-federation:init --project=shell --port=4200 --type=dynamic-host
```

```bash
pnpm nx g @angular-architects/native-federation:init --project=plugin.alarms.remote --port=4202 --type=remote
```

nx CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
pnpm nx g @nx/angular:component apps/plugin.alarms.remote/src/app/my-name
```

## Building

To build all the projects:

```bash
pnpm build:all
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests


Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

# nx
For more information on using nx workspace, visit [nx workspace overview] (https://nx.dev/docs/getting-started/intro)
