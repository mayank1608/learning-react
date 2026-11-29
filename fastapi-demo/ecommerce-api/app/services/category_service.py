from unicodedata import category
from bson import ObjectId
from pymongo import ReturnDocument

from app.core.database import db
from app.schemas.category_schema import (
    CategoryCreate,
    CategoryResponse,
    CategoryUpdate
)

class CategoryService:

    @staticmethod
    async def create(payload: CategoryCreate):

        category = {
            "name": payload.name
        }

        result = await db.categories.insert_one(
            category
        )

        # return str(result.inserted_id)
        category["_id"] = str(result.inserted_id);
        return category

    @staticmethod
    async def get_all():
        return await db.categories.find().to_list(
            length=None
        )

    @staticmethod
    async def get_by_id(category_id: str):
        return await db.categories.find_one(
            {"_id": category_id}
        )
        
    @staticmethod
    async def update(category_id: str, payload:CategoryUpdate):
        result = await db.categories.find_one_and_update(
            {"_id": ObjectId(category_id)}, 
            { "$set": { "name": payload.name } },
            return_document=ReturnDocument.AFTER
        )
        return result
        
    @staticmethod
    async def delete(category_id: str):
        return await db.categories.find_one_and_delete(
             {"_id": ObjectId(category_id)}
        )