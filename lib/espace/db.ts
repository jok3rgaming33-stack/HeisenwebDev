import "server-only";
import postgres from "postgres";

/**
 * Base de l'espace client (Neon). DATABASE_URL est ajoutée par Vercel quand la base est reliée au projet.
 * Les tables se créent toutes seules au premier accès.
 */
export const espaceReady = () => Boolean(process.env.DATABASE_URL);

const SCHEMA = `
create table if not exists projets (
  id uuid primary key default gen_random_uuid(),
  client text not null,
  titre text not null,
  planning text not null default '',
  emails text[] not null,
  archive boolean not null default false,
  cree_le timestamptz not null default now()
);
create table if not exists etapes (
  id uuid primary key default gen_random_uuid(),
  projet_id uuid not null references projets on delete cascade,
  position int not null,
  nom text not null,
  poids int not null check (poids between 0 and 100)
);
create table if not exists elements (
  id uuid primary key default gen_random_uuid(),
  etape_id uuid not null references etapes on delete cascade,
  position serial,
  libelle text not null,
  statut text not null default 'a-faire' check (statut in ('a-faire','en-cours','a-valider','fait'))
);
create table if not exists demandes (
  id uuid primary key default gen_random_uuid(),
  projet_id uuid not null references projets on delete cascade,
  titre text not null,
  aide text not null default '',
  type text not null check (type in ('fichier','texte')),
  texte text,
  recue boolean not null default false,
  cree_le timestamptz not null default now()
);
create table if not exists fichiers (
  id uuid primary key default gen_random_uuid(),
  projet_id uuid not null references projets on delete cascade,
  demande_id uuid references demandes on delete cascade,
  nom text not null,
  mime text not null,
  taille int not null,
  complet boolean not null default false,
  auteur text not null check (auteur in ('client','admin')),
  cree_le timestamptz not null default now()
);
create table if not exists morceaux (
  fichier_id uuid not null references fichiers on delete cascade,
  n int not null,
  data bytea not null,
  primary key (fichier_id, n)
);
create table if not exists avancees (
  id uuid primary key default gen_random_uuid(),
  projet_id uuid not null references projets on delete cascade,
  element_id uuid references elements on delete set null,
  fichier_id uuid references fichiers on delete set null,
  titre text not null,
  texte text not null default '',
  avis text not null default 'aucun' check (avis in ('aucun','attente','valide','correction')),
  cree_le timestamptz not null default now()
);
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  avancee_id uuid not null references avancees on delete cascade,
  auteur text not null check (auteur in ('client','admin')),
  email text not null,
  type text not null default 'message' check (type in ('message','validation','correction')),
  texte text not null default '',
  cree_le timestamptz not null default now()
);
create table if not exists liens (
  jeton text primary key,
  email text not null,
  ip text not null default '',
  expire_le timestamptz not null,
  utilise boolean not null default false,
  cree_le timestamptz not null default now()
);
create table if not exists sessions (
  jeton text primary key,
  email text not null,
  expire_le timestamptz not null
);
create index if not exists etapes_projet on etapes (projet_id);
create index if not exists elements_etape on elements (etape_id);
create index if not exists demandes_projet on demandes (projet_id);
create index if not exists fichiers_projet on fichiers (projet_id);
create index if not exists avancees_projet on avancees (projet_id);
create index if not exists messages_avancee on messages (avancee_id);
`;

type Sql = ReturnType<typeof postgres>;
const store = globalThis as unknown as { espaceDb?: Promise<Sql> };

async function connect(): Promise<Sql> {
  const sql = postgres(process.env.DATABASE_URL!, { max: 3, idle_timeout: 20, prepare: false, onnotice: () => {} });
  await sql.begin(async (tx) => {
    // Un seul serveur à la fois crée les tables.
    await tx`select pg_advisory_xact_lock(7304521)`;
    await tx.unsafe(SCHEMA);
  });
  return sql;
}

export function db(): Promise<Sql> {
  store.espaceDb ??= connect().catch((error) => {
    store.espaceDb = undefined;
    throw error;
  });
  return store.espaceDb;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isId = (value: unknown): value is string => typeof value === "string" && UUID.test(value);
