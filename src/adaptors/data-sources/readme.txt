In this case, the data-sources are implementations of our repositories
defined in our Core, here you will find a mysql implementation
and a postgresql implementation because I decided to store
things on separate databases in order to not compromise the
availability of the whole system (and as a POC).

Here you could have any data source you want if you work with
AI and need to fetch elastic data, implement it here, and so on…

The use-cases hold the APIs as microservices.
They use both data sources and Core Services to provide a REST API.
We can split this the way we want, we can have different
routes in different ports, or we can transform each use-case
 in a serverless function easily.

