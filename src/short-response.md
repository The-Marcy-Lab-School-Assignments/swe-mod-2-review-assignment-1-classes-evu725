# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Song` and a `MediaItem` have an inheritance relationship because "a song is a type of media item". Meanwhile a team and player have a composition relationship because "a team has many players".

1. A `Car` class and an `Engine` class, where a car contains an engine
2. A `Dog` class and an `Animal` class, where a dog is a type of animal
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape
5. A `Computer` class and a `CPU` class, where a computer contains a CPU
6. A `Manager` class and an `Employee` class, where a manager is a type of employee

### Response 1

1. A `Car` and an `Engine` class have a composition relationship because "a car contains an engine".
2. A `Dog` and an `Animal` class have a inheritance relationship because "a dog type of animal".
3. A `Classroom` and a `Student` class have a composition relationship because "a classroom contains multiple students".
4. A `Rectangle` and a `Shape` class have an inheritance relationship because "a rectangle is a type of shape".
5. A `Computer` and a `CPU` class have a composition relationship because "a computer contains a CPU".
6. A `Manager` and an `Employee` have an inheritance relationship because "a manager is a type of employee".

---

## Question 2

In Problem 1, you are asked to implement a `Song`, `Podcast`, and `Audiobook` classes that all extend the `MediaItem` base class. Each class has their own `play()` method. This demonstrates **polymorphism**.

In your own words, explain what polymorphism means and why it is useful. Use the `MediaItem` example from this assignment to support your explanation.

### Response 2

What is polymorphism?
**Polymorphism** is the ability for subclasses of the same superclass to use the same methods and properties, but each subclass can implement them in its own way.

It is useful because it allows you to write code that works with objects of different types without needing to know their specific subclass. This makes the code more **flexible**, easier to **maintain**, and reduces **redundancy**.

The superclass is `MediaItem`. The subclasses is `Song`, `Podcast`, and `Audiobook`. All three subclasses have a `play()` method, but each one behaves differently when called. For any `MediaItem` object is the same way in your code and how it calls `play()` method. The actual behavior depends on whether it is a `Song`, `Podcast`, or `Audiobook`.

---

## Question 3

In JavaScript classes, properties and methods can be either **instance-level** or **static**.

a) What is the difference between an instance property and a static property?

b) Give an example of when you would want to use a static property or method instead of an instance property or method.

### Response 3

a) An **instance property** belongs to a specific object created from a class, so each instance has its own copy and can have different values.
A **static property** belongs to the class itself, not to any individual instance. It is shared by all instances. Static properties are accessed through the class, not through objects.

b) A **static** property or method is used when the  value or behavior is the same for ALL instances of a class. For example, a static property can be used to keep track of how many objects have been created or a static method can be used as a helper method related to the class but not to any single instance.