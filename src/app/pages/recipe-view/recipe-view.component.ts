import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-recipe-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recipe-view.component.html',
  styleUrls: ['./recipe-view.component.css']
})
export class RecipeViewComponent {
  shoppingList: string[] = [];

  constructor(private cartService: CartService) { }

  recipes = [
    {
      name: 'Creamy Garlic Pasta',
      description: 'A rich and creamy garlic pasta that’s quick and delicious!',
      ingredients: ['Pasta', 'Garlic', 'Cream', 'Parmesan', 'Salt', 'Pepper'],
      instructions: [
        'Boil the pasta until al dente.',
        'Sauté garlic in butter.',
        'Add cream and simmer.',
        'Mix in parmesan cheese.',
        'Combine with pasta and serve.'
      ]
    },
    {
      name: 'Grilled Chicken',
      description: 'Juicy, herby grilled chicken perfect for summer meals.',
      ingredients: ['Chicken breast', 'Olive oil', 'Lemon', 'Herbs', 'Salt', 'Pepper'],
      instructions: [
        'Marinate chicken in oil, lemon, and herbs.',
        'Preheat grill to medium-high.',
        'Grill chicken 5–6 minutes per side.',
        'Rest before serving.'
      ]
    },
    {
      name: 'Fresh Garden Salad',
      description: 'A refreshing, colorful mix of garden vegetables.',
      ingredients: ['Lettuce', 'Tomatoes', 'Cucumber', 'Carrots', 'Vinaigrette'],
      instructions: [
        'Chop all vegetables.',
        'Toss with vinaigrette.',
        'Serve chilled.'
      ]
    },
    {
      name: 'Tomato Basil Soup',
      description: 'A warm and comforting tomato soup with fresh basil.',
      ingredients: ['Tomatoes', 'Onion', 'Garlic', 'Basil', 'Cream', 'Salt'],
      instructions: [
        'Sauté onion and garlic.',
        'Add tomatoes and cook down.',
        'Blend until smooth.',
        'Stir in cream and basil.'
      ]
    },
    {
      name: 'Spicy Veggie Burger',
      description: 'A flavorful veggie burger with a spicy kick.',
      ingredients: ['Black beans', 'Oats', 'Chili powder', 'Onion', 'Garlic'],
      instructions: [
        'Mash black beans and mix with spices.',
        'Form into patties.',
        'Cook on skillet until golden brown.',
        'Serve on buns with toppings.'
      ]
    },
    {
      name: 'Lemon Herb Salmon',
      description: 'Delicate salmon baked with lemon and herbs.',
      ingredients: ['Salmon fillets', 'Lemon', 'Dill', 'Garlic', 'Olive oil', 'Salt'],
      instructions: [
        'Preheat oven to 375°F.',
        'Season salmon with herbs and lemon.',
        'Bake for 15–20 minutes.',
        'Serve with vegetables or rice.'
      ]
    }
  ];

  addToShoppingList(ingredient: string) {
    if (!this.shoppingList.includes(ingredient)) {
      this.shoppingList.push(ingredient);
    }
  }

  removeFromShoppingList(ingredient: string) {
    this.shoppingList = this.shoppingList.filter(item => item !== ingredient);
  }

  addToCart(recipe: any) {
    this.cartService.addToCart({
      name: recipe.name,
      description: recipe.description
    });
  }
}