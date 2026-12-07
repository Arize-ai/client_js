import { readFileSync } from "node:fs";
import {
  listSamlIdentityProviders,
  createSamlIdentityProvider,
  getSamlIdentityProvider,
  updateSamlIdentityProvider,
  deleteSamlIdentityProvider,
  listSamlRoleMappings,
  addSamlRoleMapping,
  updateSamlRoleMapping,
  removeSamlRoleMapping,
} from "../src";

function writeResult(value: unknown) {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

async function main() {
  const xmlFile = process.env.SAML_METADATA_XML_FILE;
  const domain = process.env.SAML_TEST_DOMAIN;
  if (!xmlFile || !domain)
    throw new Error(
      "Set SAML_METADATA_XML_FILE and SAML_TEST_DOMAIN for a test account",
    );
  const xml = readFileSync(xmlFile, "utf8");
  const created = await createSamlIdentityProvider({
    emailDomains: [domain],
    metadataXml: xml,
    enforceSaml: false,
    syncUserRoles: true,
    signAuthn: true,
    allowLoginWithDefaults: false,
    roleMappings: [
      {
        attributes: { groups: "rest-admins" },
        isAccountAdmin: true,
      },
    ],
  });
  writeResult(await listSamlIdentityProviders());
  writeResult(await getSamlIdentityProvider({ idpId: created.id }));
  writeResult(
    await updateSamlIdentityProvider({
      idpId: created.id,
      syncUserRoles: false,
    }),
  );
  const added = await addSamlRoleMapping({
    idpId: created.id,
    attributes: { groups: "secondary" },
    isAccountAdmin: true,
  });
  if (added.id === null)
    throw new Error("Read the mapping again to obtain its ID");
  await updateSamlRoleMapping({
    idpId: created.id,
    mappingId: added.id,
    projectRoles: null,
  });
  writeResult(await listSamlRoleMappings({ idpId: created.id }));
  await removeSamlRoleMapping({ idpId: created.id, mappingId: added.id });
  await deleteSamlIdentityProvider({ idpId: created.id });
}
void main().catch((err) => {
  process.stderr.write(`${String(err)}\n`);
  process.exitCode = 1;
});
