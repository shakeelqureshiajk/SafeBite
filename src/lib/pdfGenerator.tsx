import { jsPDF } from "jspdf";
import { MealPlan } from "@/components/MealPlanDisplay";

export const generateMealPlanPDF = (mealPlan: MealPlan, userName: string) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  let yPosition = 15;

  // Helper function to add a new page
  const addPageWithHeader = () => {
    doc.addPage();
    yPosition = 15;
  };

  // Header background with gradient effect
  doc.setFillColor(46, 125, 90);
  doc.rect(0, 0, pageWidth, 55, 'F');
  
  // Lighter gradient overlay
  doc.setFillColor(82, 162, 128);
  doc.rect(0, 0, pageWidth, 30, 'F');
  
  // Title
  doc.setFontSize(32);
  doc.setTextColor(255, 255, 255);
  doc.setFont(undefined, 'bold');
  doc.text("Meal Plan Generator", pageWidth / 2, 22, { align: "center" });
  
  // User name
  if (userName) {
    doc.setFontSize(16);
    doc.setFont(undefined, 'normal');
    doc.text(`${userName}'s Personalized Plan`, pageWidth / 2, 38, { align: "center" });
  } else {
    doc.setFontSize(16);
    doc.setFont(undefined, 'normal');
    doc.text("Your Personalized Plan", pageWidth / 2, 38, { align: "center" });
  }
  
  doc.setFontSize(12);
  doc.text(`${mealPlan.plan_type}`, pageWidth / 2, 48, { align: "center" });
  
  yPosition = 65;

  // Stats box
  doc.setFillColor(248, 250, 249);
  doc.setDrawColor(46, 125, 90);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 22, 3, 3, 'FD');
  
  // Weekly calories stat
  doc.setFillColor(46, 125, 90);
  doc.circle(margin + 10, yPosition + 11, 5, 'F');
  
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.setFont(undefined, 'normal');
  doc.text("Weekly Calories", margin + 18, yPosition + 9);
  
  doc.setFontSize(13);
  doc.setTextColor(30, 30, 30);
  doc.setFont(undefined, 'bold');
  doc.text(String(mealPlan.total_calories_weekly), margin + 18, yPosition + 17);
  
  // Duration stat
  const midPoint = pageWidth / 2 + 10;
  doc.setFillColor(82, 162, 128);
  doc.circle(midPoint, yPosition + 11, 5, 'F');
  
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.setFont(undefined, 'normal');
  doc.text("Duration", midPoint + 8, yPosition + 9);
  
  doc.setFontSize(13);
  doc.setTextColor(30, 30, 30);
  doc.setFont(undefined, 'bold');
  doc.text("7 Days", midPoint + 8, yPosition + 17);
  
  yPosition += 32;

  // Days and meals
  mealPlan.days.forEach((day, dayIndex) => {
    // Check if we need a new page
    if (yPosition > 220) {
      addPageWithHeader();
    }

    // Day card background
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(46, 125, 90);
    doc.setLineWidth(0.8);
    const dayCardHeight = 15 + (day.meals.length * 32);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, Math.min(dayCardHeight, pageHeight - yPosition - 20), 3, 3, 'FD');
    
    // Day header
    doc.setFillColor(46, 125, 90);
    doc.roundedRect(margin + 5, yPosition + 5, 18, 8, 2, 2, 'F');
    doc.setFontSize(11);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text(`${dayIndex + 1}`, margin + 14, yPosition + 10.5, { align: "center" });
    
    doc.setFontSize(15);
    doc.setTextColor(30, 30, 30);
    doc.text(day.day, margin + 28, yPosition + 11);
    
    // Daily total calories
    const dailyCalories = day.meals.reduce((sum, meal) => sum + (parseInt(meal.calories) || 0), 0);
    doc.setFillColor(240, 248, 245);
    const calText = `${dailyCalories} cal`;
    const calWidth = doc.getTextWidth(calText) + 10;
    doc.roundedRect(pageWidth - margin - calWidth - 5, yPosition + 5, calWidth, 8, 2, 2, 'F');
    doc.setFontSize(9);
    doc.setTextColor(46, 125, 90);
    doc.setFont(undefined, 'bold');
    doc.text(calText, pageWidth - margin - calWidth, yPosition + 10.5);
    
    yPosition += 18;

    // Meals in grid layout
    day.meals.forEach((meal, mealIndex) => {
      // Check if we need a new page
      if (yPosition > 250) {
        addPageWithHeader();
      }

      // Meal card
      doc.setFillColor(252, 254, 253);
      doc.setDrawColor(220, 235, 228);
      doc.setLineWidth(0.5);
      doc.roundedRect(margin + 8, yPosition, pageWidth - 2 * margin - 16, 28, 2.5, 2.5, 'FD');
      
      // Meal icon circle
      doc.setFillColor(240, 248, 245);
      doc.circle(margin + 15, yPosition + 7, 4, 'F');
      
      // Meal name
      doc.setFontSize(11);
      doc.setTextColor(30, 30, 30);
      doc.setFont(undefined, 'bold');
      doc.text(meal.name, margin + 22, yPosition + 8);
      
      // Meal items
      doc.setFontSize(8.5);
      doc.setTextColor(80, 80, 80);
      doc.setFont(undefined, 'normal');
      const items = doc.splitTextToSize(meal.items, pageWidth - 2 * margin - 32);
      doc.text(items, margin + 13, yPosition + 14);
      
      // Calories badge at bottom
      const mealCalText = String(meal.calories);
      doc.setDrawColor(255, 200, 150);
      doc.setLineWidth(0.3);
      doc.line(margin + 13, yPosition + 22, pageWidth - margin - 23, yPosition + 22);
      
      doc.setFontSize(7.5);
      doc.setTextColor(120, 120, 120);
      doc.text("Calories", margin + 13, yPosition + 26);
      
      const badgeWidth = doc.getTextWidth(mealCalText) + 8;
      doc.setFillColor(255, 243, 224);
      doc.setDrawColor(255, 200, 150);
      doc.roundedRect(pageWidth - margin - badgeWidth - 16, yPosition + 23, badgeWidth, 5, 1.5, 1.5, 'FD');
      doc.setFontSize(9);
      doc.setTextColor(230, 126, 34);
      doc.setFont(undefined, 'bold');
      doc.text(mealCalText, pageWidth - margin - badgeWidth - 14, yPosition + 26.5);
      
      yPosition += 30;
    });

    // Add spacing between days
    yPosition += 8;
  });

  // Footer
  const totalPages = doc.internal.pages.length - 1;
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(
      `Weekly Meal Plan by SafeBite | Page ${i} of ${totalPages}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: "center" }
    );
  }

  // Save the PDF
  const fileName = userName ? `${userName}_meal_plan.pdf` : "meal_plan.pdf";
  doc.save(fileName);
};
