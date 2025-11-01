from emergentintegrations.llm.chat import LlmChat, UserMessage
from typing import List
from models.upload import ColumnData
import os
import json

async def generate_ai_summary(columns: List[ColumnData], x_axis: str, y_axis: str) -> str:
    """
    Generate AI summary for the dataset using OpenAI GPT-4.
    """
    try:
        api_key = os.environ.get("EMERGENT_LLM_KEY")
        if not api_key:
            return "AI summary generation is disabled. No API key configured."
        
        # Prepare data sample for AI analysis
        x_col = next((col for col in columns if col.header == x_axis), None)
        y_col = next((col for col in columns if col.header == y_axis), None)
        
        if not x_col or not y_col:
            return "Unable to generate summary: columns not found."
        
        # Take sample of data (first 50 rows max)
        sample_size = min(50, len(x_col.values))
        data_sample = [
            {x_axis: x_col.values[i], y_axis: y_col.values[i]}
            for i in range(sample_size)
        ]
        
        # Initialize LLM chat
        chat = LlmChat(
            api_key=api_key,
            session_id="excel-analytics-summary",
            system_message="You are a data analyst expert. Provide concise insights from data."
        ).with_model("openai", "gpt-4o")
        
        # Create analysis prompt
        prompt = f"""Analyze this Excel data and provide a brief summary (3-5 bullet points) of key insights, trends, patterns, or correlations.

Data columns: {x_axis} (X-axis) and {y_axis} (Y-axis)
Sample data ({sample_size} rows):
{json.dumps(data_sample, indent=2)}

Provide actionable insights in a concise format."""
        
        user_message = UserMessage(text=prompt)
        response = await chat.send_message(user_message)
        
        return response
    
    except Exception as e:
        return f"Failed to generate AI summary: {str(e)}"
