import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface MealPlanFormProps {
  onGenerate: (formData: FormData) => void;
  isLoading: boolean;
}

export interface FormData {
  name: string;
  age: string;
  gender: string;
  height: string;
  weight: string;
  goal: string;
  food_preference: string;
  health_condition: string;
  allergies: string;
  meals_per_day: string;
}

export const MealPlanForm = ({ onGenerate, isLoading }: MealPlanFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    goal: "",
    food_preference: "",
    health_condition: "",
    allergies: "",
    meals_per_day: "3",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const lettersPattern = /^[A-Za-z\s]+$/;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    const newErrors: Partial<FormData> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.age.trim()) {
      newErrors.age = "Age is required";
    }
    if (!formData.gender.trim()) {
      newErrors.gender = "Gender is required";
    }
    if (!formData.height.trim()) {
      newErrors.height = "Height is required";
    }
    if (!formData.weight.trim()) {
      newErrors.weight = "Weight is required";
    }
    if (!formData.goal.trim()) {
      newErrors.goal = "Goal is required";
    }
    if (!formData.food_preference.trim()) {
      newErrors.food_preference = "Food preference is required";
    }
    // Validate that specific text fields contain only letters and spaces
    const textFields: Array<keyof FormData> = [
      "name",
      "food_preference",
      "health_condition",
      "allergies",
    ];

    textFields.forEach((field) => {
      const value = formData[field]?.trim() || "";
      // Only validate when there is a value (health_condition and allergies are optional)
      if (value && !lettersPattern.test(value)) {
        newErrors[field] = "Only letters and spaces are allowed";
      }
    });
    
    setErrors(newErrors);
    
    // If there are errors, don't submit
    if (Object.keys(newErrors).length > 0) {
      return;
    }
    
    onGenerate(formData);
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    // For name, food_preference, allergies, and health_condition, strip any non-letter/space characters
    const sanitizeFields = [
      "name",
      "food_preference",
      "health_condition",
      "allergies",
    ];

    if (sanitizeFields.includes(field)) {
      value = value.replace(/[^A-Za-z\s]/g, "");
    }

    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto backdrop-blur-sm bg-card/95 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] transition-shadow duration-300">
      <CardHeader className="space-y-1">
        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Generate Your Meal Plan
        </CardTitle>
        <CardDescription className="text-base">
          Fill in your details to get a personalized 7-day meal plan
        </CardDescription>
        <p className="text-sm text-muted-foreground mt-2">
          * Required fields
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={`transition-all duration-200 focus:ring-2 focus:ring-primary ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                type="number"
                placeholder="Your age"
                value={formData.age}
                onChange={(e) => handleInputChange("age", e.target.value)}
                className={`transition-all duration-200 focus:ring-2 focus:ring-primary ${errors.age ? 'border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors.age && <p className="text-sm text-red-500">{errors.age}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                <SelectTrigger className={`transition-all duration-200 focus:ring-2 focus:ring-primary ${errors.gender ? 'border-red-500 focus:ring-red-500' : ''}`}>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.gender && <p className="text-sm text-red-500">{errors.gender}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="goal">Goal *</Label>
              <Input
                id="goal"
                placeholder="E.g., lose weight, gain muscle, maintain"
                value={formData.goal}
                onChange={(e) => handleInputChange("goal", e.target.value)}
                className={`transition-all duration-200 focus:ring-2 focus:ring-primary ${errors.goal ? 'border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors.goal && <p className="text-sm text-red-500">{errors.goal}</p>}
            </div>
          </div>

          {/* Physical Measurements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="height">Height (cm) *</Label>
              <Input
                id="height"
                type="number"
                placeholder="170"
                value={formData.height}
                onChange={(e) => handleInputChange("height", e.target.value)}
                className={`transition-all duration-200 focus:ring-2 focus:ring-primary ${errors.height ? 'border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors.height && <p className="text-sm text-red-500">{errors.height}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg) *</Label>
              <Input
                id="weight"
                type="number"
                placeholder="70"
                value={formData.weight}
                onChange={(e) => handleInputChange("weight", e.target.value)}
                className={`transition-all duration-200 focus:ring-2 focus:ring-primary ${errors.weight ? 'border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors.weight && <p className="text-sm text-red-500">{errors.weight}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="food_preference">Food Preference *</Label>
              <Input
                id="food_preference"
                placeholder="E.g., Halal, dairy-free, vegetarian, non-vegetarian"
                value={formData.food_preference}
                onChange={(e) => handleInputChange("food_preference", e.target.value)}
                className={`transition-all duration-200 focus:ring-2 focus:ring-primary ${errors.food_preference ? 'border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors.food_preference && <p className="text-sm text-red-500">{errors.food_preference}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="meals_per_day">Meals Per Day</Label>
              <Select
                value={formData.meals_per_day}
                onValueChange={(value) => handleInputChange("meals_per_day", value)}
              >
                <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-primary">
                  <SelectValue placeholder="Select meals" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Meals</SelectItem>
                  <SelectItem value="3">3 Meals</SelectItem>
                  <SelectItem value="4">4 Meals</SelectItem>
                  <SelectItem value="5">5 Meals</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="health_condition">Health Condition (Optional)</Label>
            <Input
              id="health_condition"
              placeholder="E.g., diabetes, hypertension"
              value={formData.health_condition}
              onChange={(e) => handleInputChange("health_condition", e.target.value)}
              className="transition-all duration-200 focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="allergies">Allergies (Optional)</Label>
            <Input
              id="allergies"
              placeholder="E.g., nuts, dairy, gluten"
              value={formData.allergies}
              onChange={(e) => handleInputChange("allergies", e.target.value)}
              className="transition-all duration-200 focus:ring-2 focus:ring-primary"
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 text-lg font-semibold bg-gradient-to-r  bg-primary hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating Your Plan...
              </>
            ) : (
              "Generate Meal Plan"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

