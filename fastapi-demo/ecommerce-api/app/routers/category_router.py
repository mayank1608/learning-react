from fastapi import APIRouter
from app.services.category_service import CategoryService
from app.schemas.category_schema import (
    CategoryCreate,
    CategoryCreateResponse,
    CategoryResponse,
    CategoryUpdate
)

router = APIRouter()


@router.post("", response_model=CategoryCreateResponse)
async def create_category(
    payload: CategoryCreate
):
    category = await CategoryService.create(payload)
    print(category)
    category["id"] = str(category["_id"])
    return {
        "success": True,
        "message": "Category Created",
        "data": category
    }


@router.get("")
async def get_categories():
    categories = await CategoryService.get_all()
    for category in categories:
        category["_id"] = str(category["_id"])
    print(categories)
    return {
        "success": True,
        "message": "Categories List",
        "data": categories
    }


@router.get("/{category_id}")
async def get_category(
    category_id: str
):
    category = await CategoryService.get_by_id(category_id)
    return {
        "success": True,
        "message": "Category Details",
        "data": category
    }


@router.put("/{category_id}", response_model=CategoryCreateResponse)
async def update_category(
    category_id: str,
    payload: CategoryUpdate
):
    category = await CategoryService.update(category_id, payload)
    category["id"] = str(category["_id"])
    print(f"category: {category}")
    
    return {
        "success": True,
        "message": "Category Updated",
        "data": category
    }


@router.delete("/{category_id}")
async def delete_category(
    category_id: str
):
    category = await CategoryService.delete(category_id)
    return {
        "success": True,
        "message": "Category Deleted",
        "data": category
    }