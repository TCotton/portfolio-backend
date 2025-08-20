Now we can dive into the Services and see how
that is connected with the business rule.
Notice that this service uses the repository,
 so it needs to receive it injected in the constructor.

 this is where dependency injection happens.
This service is responsible for the business logic
and it uses the repository to access data.
It is a pure function that can be tested independently.
// It does not depend on any external state or side effects.
// This makes it easy to test and maintain.
//// The service is also responsible for handling errors
// and returning the appropriate response to the caller.
// This is where we can add logging, error handling,
and other cross-cutting concerns.z