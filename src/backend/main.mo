import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Text "mo:core/Text";

actor {
  type Category = {
    #rice;
    #meat;
    #fish;
    #vegetarian;
    #snacks;
    #desserts;
    #traditionalDishes;
  };

  module Category {
    public func compare(cat1 : Category, cat2 : Category) : Order.Order {
      switch (cat1, cat2) {
        case (#rice, #rice) { #equal };
        case (#meat, #meat) { #equal };
        case (#fish, #fish) { #equal };
        case (#vegetarian, #vegetarian) { #equal };
        case (#snacks, #snacks) { #equal };
        case (#desserts, #desserts) { #equal };
        case (#traditionalDishes, #traditionalDishes) { #equal };

        case (#rice, _) { #less };
        case (#meat, #rice) { #greater };
        case (#meat, _) { #less };
        case (#fish, #rice) { #greater };
        case (#fish, #meat) { #greater };
        case (#fish, _) { #less };
        case (#vegetarian, #rice) { #greater };
        case (#vegetarian, #meat) { #greater };
        case (#vegetarian, #fish) { #greater };
        case (#vegetarian, _) { #less };
        case (#snacks, #desserts) { #less };
        case (#snacks, _) { #greater };
        case (#desserts, #traditionalDishes) { #less };
        case (#desserts, _) { #greater };
        case (#traditionalDishes, _) { #greater };
      };
    };
  };

  type Ingredient = {
    name : Text;
    measurement : Text;
  };

  type Recipe = {
    id : Text;
    title : Text;
    category : Category;
    ingredients : [Ingredient];
    prepTime : Nat;
    cookTime : Nat;
    instructions : [Text];
    spiceGuidance : Text;
    cookingTips : Text;
    nutritionInfo : ?Text;
    coverImage : ?Text;
    isLowSpice : Bool;
    isQuick : Bool;
    isVegetarian : Bool;
    isDiabeticFriendly : Bool;
    isBeginnerFriendly : Bool;
  };

  module Recipe {
    public func compareByTitle(recipe1 : Recipe, recipe2 : Recipe) : Order.Order {
      Text.compare(recipe1.title, recipe2.title);
    };
  };

  let recipes = Map.empty<Text, Recipe>();

  public shared ({ caller }) func addRecipe(recipe : Recipe) : async () {
    if (recipes.containsKey(recipe.id)) {
      Runtime.trap("Recipe with id " # recipe.id # " already exists");
    };
    recipes.add(recipe.id, recipe);
  };

  public query ({ caller }) func getCategories() : async [Category] {
    [#rice, #meat, #fish, #vegetarian, #snacks, #desserts, #traditionalDishes];
  };

  public query ({ caller }) func getRecipes(limit : Nat, offset : Nat) : async [Recipe] {
    let allRecipes = recipes.values().toArray();
    let size = allRecipes.size();

    if (offset >= size) {
      return [];
    };

    let end = if (offset + limit > size) { size } else {
      offset + limit;
    };
    allRecipes.sliceToArray(offset, end);
  };

  public query ({ caller }) func getRecipeById(id : Text) : async ?Recipe {
    recipes.get(id);
  };

  public query ({ caller }) func searchRecipes(
    keyword : Text,
    lowSpice : ?Bool,
    quick : ?Bool,
    vegetarian : ?Bool,
    diabeticFriendly : ?Bool,
    beginnerFriendly : ?Bool,
  ) : async [Recipe] {
    let filteredRecipes = recipes.values().toArray().filter(
      func(recipe) {
        let matchesKeyword = recipe.title.toLower().contains(#text(keyword.toLower())) or
          recipe.instructions.find(
            func(instruction) {
              instruction.toLower().contains(#text(keyword.toLower()));
            }
          ) != null;

        let matchesLowSpice = switch (lowSpice) {
          case (?true) { recipe.isLowSpice };
          case (_) { true };
        };

        let matchesQuick = switch (quick) {
          case (?true) { recipe.isQuick };
          case (_) { true };
        };

        let matchesVegetarian = switch (vegetarian) {
          case (?true) { recipe.isVegetarian };
          case (_) { true };
        };

        let matchesDiabeticFriendly = switch (diabeticFriendly) {
          case (?true) { recipe.isDiabeticFriendly };
          case (_) { true };
        };

        let matchesBeginnerFriendly = switch (beginnerFriendly) {
          case (?true) { recipe.isBeginnerFriendly };
          case (_) { true };
        };

        matchesKeyword and
        matchesLowSpice and
        matchesQuick and
        matchesVegetarian and
        matchesDiabeticFriendly and
        matchesBeginnerFriendly;
      }
    );

    filteredRecipes.sort(Recipe.compareByTitle);
  };
};
