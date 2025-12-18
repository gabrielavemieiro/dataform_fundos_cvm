declare({
  database: "projeto-cvm-fundos", // O ID do projeto no GCP
  schema: "raw_data",            // O nome do Dataset onde subiu os CSVs
  name: "registro_fundo_cvm",   // O nome da 1 tabela no BigQuery
});

declare({
  database: "projeto-cvm-fundos", // O ID do projeto no GCP
  schema: "raw_data",            // O nome do Dataset onde subiu os CSVs
  name: "registro_classe_cvm",   // O nome da 2 tabela no BigQuery
});


declare({
  database: "projeto-cvm-fundos", // O ID do projeto no GCP
  schema: "raw_data",            // O nome do Dataset onde subiu os CSVs
  name: "registro_subclasse_cvm",   // O nome da 3 tabela no BigQuery
});
