import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'oeavtdhs',
    dataset: 'production'
  },
  deployment: {
    // identifiant du Studio en ligne (julienmonges.sanity.studio) : évite la question à chaque mise en ligne
    appId: 'jmnckievpca5fv1p7hlyjs0t',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
