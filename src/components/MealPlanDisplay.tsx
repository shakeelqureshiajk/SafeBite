import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Download, RefreshCw, Utensils, Flame, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Meal {
  name: string;
  items: string;
  calories: string;
}

export interface Day {
  day: string;
  meals: Meal[];
}

export interface MealPlan {
  plan_type: string;
  total_calories_weekly: string;
  days: Day[];
}

interface MealPlanDisplayProps {
  mealPlan: MealPlan;
  userName: string;
  onDownloadPDF: () => void;
  onRegenerate: () => void;
}

export const MealPlanDisplay = ({ mealPlan, userName, onDownloadPDF, onRegenerate }: MealPlanDisplayProps) => {
  const [openDays, setOpenDays] = useState<string[]>(["Day 1"]);

  const toggleDay = (day: string) => {
    setOpenDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 p-8 md:p-12 shadow-2xl border border-primary/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-accent/30 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-primary/30 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary shadow-lg mb-4 animate-scale-in">
            <Utensils className="h-10 w-10 text-white" />
          </div>
          
          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              {userName ? `${userName}'s Meal Plan` : "Your Personalized Meal Plan"}
            </h2>
            <p className="text-xl md:text-2xl font-semibold text-foreground/90">
              {mealPlan.plan_type}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
            <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-background/60 backdrop-blur-sm border border-primary/20 shadow-lg">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Flame className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs text-muted-foreground font-medium">Weekly Calories</p>
                <p className="text-lg font-bold text-foreground">{mealPlan.total_calories_weekly}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-background/60 backdrop-blur-sm border border-primary/20 shadow-lg">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs text-muted-foreground font-medium">Duration</p>
                <p className="text-lg font-bold text-foreground">7 Days</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button
              onClick={onDownloadPDF}
              className="bg-primary hover:bg-primary/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 text-base h-12 px-8 text-white"
              size="lg"
            >
              <Download className="mr-2 h-5 w-5" />
              Download as PDF
            </Button>
            <Button
              onClick={onRegenerate}
              variant="outline"
              size="lg"
              className="border-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-base h-12 px-8"
            >
              <RefreshCw className="mr-2 h-5 w-5" />
              Regenerate Plan
            </Button>
          </div>
        </div>
      </div>

      {/* Daily Meal Plans */}
      <div className="space-y-5" id="meal-plan-content">
        {mealPlan.days.map((day, dayIndex) => (
          <Collapsible
            key={day.day}
            open={openDays.includes(day.day)}
            onOpenChange={() => toggleDay(day.day)}
            className="animate-in fade-in slide-in-from-bottom-4"
            style={{ animationDelay: `${dayIndex * 50}ms` }}
          >
            <Card className="backdrop-blur-sm bg-card/95 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-primary/20 hover:border-primary/40 overflow-hidden group">
              <CollapsibleTrigger className="w-full">
                <CardHeader className="relative flex flex-row items-center justify-between space-y-0 cursor-pointer hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent/5 transition-all duration-300 p-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="flex items-center gap-4 z-10">
                    <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl font-bold text-white">{dayIndex + 1}</span>
                    </div>
                    <div className="text-left">
                      <CardTitle className="text-2xl font-bold text-foreground">
                        {day.day}
                      </CardTitle>
                      <CardDescription className="text-base mt-1 flex items-center gap-2">
                        <Utensils className="h-4 w-4" />
                        {day.meals.length} meals planned
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 z-10">
                    <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold">
                      <Flame className="h-4 w-4" />
                      {day.meals.reduce((sum, meal) => sum + (parseInt(meal.calories) || 0), 0)} cal
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-7 w-7 text-primary transition-all duration-500 group-hover:text-accent",
                        openDays.includes(day.day) && "transform rotate-180"
                      )}
                    />
                  </div>
                </CardHeader>
              </CollapsibleTrigger>
              
              <CollapsibleContent>
                <CardContent className="pt-2 pb-6 px-6">
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {day.meals.map((meal, idx) => (
                      <div
                        key={idx}
                        className="group/meal relative overflow-hidden p-5 rounded-2xl bg-gradient-to-br from-background via-muted/30 to-accent/5 border-2 border-border hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:scale-105"
                      >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl group-hover/meal:scale-150 transition-transform duration-500" />
                        
                        <div className="relative z-10 space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                                <Utensils className="h-5 w-5 text-primary" />
                              </div>
                              <h4 className="font-bold text-lg text-foreground leading-tight">{meal.name}</h4>
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground leading-relaxed min-h-[3rem]">
                            {meal.items}
                          </p>
                          
                          <div className="pt-2 flex items-center justify-between border-t border-border/50">
                            <span className="text-xs text-muted-foreground font-medium">Calories</span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold bg-primary/20 text-primary border border-primary/20">
                              <Flame className="h-3.5 w-3.5" />
                              {meal.calories}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Card>
          </Collapsible>
        ))}
      </div>
    </div>
  );
};
